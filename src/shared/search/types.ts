/** Оценивает, насколько target подходит под query. 0 = не подходит. */
export interface MatchStrategy {
  score(query: string, target: string): number
}

/** Порождает дополнительные варианты запроса (раскладка, транслит и т.д.). */
export interface QueryExpander {
  expand(query: string): Array<string>
}

export interface SearchField<T> {
  getText(item: T): string
  weight: number
}

/** Запрос, подготовленный один раз и применяемый к множеству элементов. */
export interface QueryMatcher {
  score<T>(item: T, fields: ReadonlyArray<SearchField<T>>): number
}

export interface Searcher {
  /** null, если запрос пустой. */
  compile(query: string): QueryMatcher | null
  /** Совпавшие элементы по убыванию релевантности, при равенстве сохраняется исходный порядок. */
  search<T>(items: ReadonlyArray<T>, query: string, fields: ReadonlyArray<SearchField<T>>): Array<T>
}
