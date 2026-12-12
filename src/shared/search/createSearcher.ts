import { cyrillicToLatinExpander, identityExpander, layoutExpander } from './expanders'
import { normalize } from './normalize'
import { fuzzyStrategy, substringStrategy } from './strategies'
import type { MatchStrategy, QueryExpander, QueryMatcher, SearchField, Searcher } from './types'

interface Config {
  strategies: Array<MatchStrategy>
  expanders: Array<QueryExpander>
}

export const createSearcher = ({ strategies, expanders }: Config): Searcher => {
  const compile = (query: string): QueryMatcher | null => {
    if (!normalize(query)) return null

    const variants = [
      ...new Set(
        expanders
          .flatMap((e) => e.expand(query))
          .map(normalize)
          .filter(Boolean)
      ),
    ]

    return {
      score: <T>(item: T, fields: ReadonlyArray<SearchField<T>>) =>
        Math.max(
          0,
          ...fields.map((field) => {
            const target = normalize(field.getText(item))
            const best = Math.max(
              0,
              ...variants.flatMap((variant) => strategies.map((s) => s.score(variant, target)))
            )
            return best * field.weight
          })
        ),
    }
  }

  const search: Searcher['search'] = (items, query, fields) => {
    const matcher = compile(query)
    if (!matcher) return [...items]

    return items
      .map((item, index) => ({ item, index, score: matcher.score(item, fields) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map((r) => r.item)
  }

  return { compile, search }
}

export const defaultSearcher = createSearcher({
  strategies: [substringStrategy, fuzzyStrategy],
  expanders: [identityExpander, layoutExpander, cyrillicToLatinExpander],
})
