import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL)
const rows = await sql`
  select p.id, u.url from pets p cross join unnest(p.photos) as u(url)
  where u.url like 'https://%' and not exists (select 1 from pet_photos f where f.url = u.url)`

for (const { id, url } of rows) {
  const response = await fetch('https://api.voyageai.com/v1/multimodalembeddings', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.VOYAGE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'voyage-multimodal-3.5',
      input_type: 'document',
      inputs: [{ content: [{ type: 'image_url', image_url: url }] }],
    }),
  })
  if (response.ok) {
    const { data } = await response.json()
    await sql`insert into pet_photos (url, pet_id, embedding)
      values (${url}, ${id}, ${JSON.stringify(data[0].embedding)}::vector) on conflict do nothing`
    console.log('ok', id)
  } else console.log('ошибка', id, response.status)
  await new Promise((resolve) => setTimeout(resolve, 21_000)) // лимит частоты без карты
}
