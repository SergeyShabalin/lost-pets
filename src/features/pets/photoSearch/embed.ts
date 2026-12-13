type ImagePart =
  { type: 'image_url'; image_url: string } | { type: 'image_base64'; image_base64: string }

export const embedImages = async (
  images: Array<ImagePart>,
  inputType: 'query' | 'document'
): Promise<Array<Array<number>>> => {
  const response = await fetch('https://api.voyageai.com/v1/multimodalembeddings', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.VOYAGE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'voyage-multimodal-3.5',
      input_type: inputType,
      inputs: images.map((image) => ({ content: [image] })),
    }),
  })
  if (!response.ok) throw new Error(`Voyage: ${response.status}`)

  const { data } = (await response.json()) as { data: Array<{ embedding: Array<number> }> }
  return data.map((item) => item.embedding)
}
