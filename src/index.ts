import express from "express"
import nunjucks from "nunjucks"
import path from "path"

const app = express()
const PORT = 3002

// Serve static files from the "src/public" directory
app.use(express.static(path.join(process.cwd(), "src/public")))

app.use(express.json())
app.set("view engine", "njk")

nunjucks.configure(path.join(process.cwd(), "src/views"), {
  autoescape: true,
  express: app,
})

// nunjucks.configure("src/views", {
//   autoescape: true,
//   express: app,
// })

app.get("/", async (_req, res) => {
  // first 151 Pokémon for dropdown
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
  const data = await response.json()

  res.render("index.njk", {
    pokemonList: data.results,
  })
})

app.get("/pokemon/:name", async (req, res) => {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${req.params.name}`
    )
    const pokemon = await response.json()
    res.json(pokemon)
  } catch {
    res.status(404).json({ error: "Pokemon not found" })
  }
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
