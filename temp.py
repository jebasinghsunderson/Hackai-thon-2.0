from sambanova import SambaNova

client = SambaNova(
    api_key="8d3b18a9-1fa7-4975-97a9-482fe640654d",
    base_url="https://api.sambanova.ai/v1",
)

response = client.chat.completions.create(
    model="Llama-4-Maverick-17B-128E-Instruct",
    messages=[
        {"role": "user", "content": "tips to grow wheat"},
    ],
    temperature=0.1,
    top_p=0.1
)

print(response.choices[0].message.content)
