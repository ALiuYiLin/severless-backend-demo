import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors())

app.get('/', (c) => {
  return c.text('Hello Cloudflare Workers + D1!')
})

// List users
app.get('/users', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM users').all()
    return c.json(results)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// Get user by ID
app.get('/users/:id', async (c) => {
  const id = c.req.param('id')
  try {
    const user = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first()
    if (!user) {
      return c.json({ error: 'User not found' }, 404)
    }
    return c.json(user)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// Create user
app.post('/users', async (c) => {
  try {
    const { name, email } = await c.req.json()
    if (!name || !email) {
      return c.json({ error: 'Missing name or email' }, 400)
    }
    const result = await c.env.DB.prepare('INSERT INTO users (name, email) VALUES (?, ?) RETURNING *')
      .bind(name, email)
      .first()
    return c.json(result, 201)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// Update user
app.put('/users/:id', async (c) => {
  const id = c.req.param('id')
  try {
    const { name, email } = await c.req.json()
    const result = await c.env.DB.prepare('UPDATE users SET name = ?, email = ? WHERE id = ? RETURNING *')
      .bind(name, email, id)
      .first()
    if (!result) {
      return c.json({ error: 'User not found' }, 404)
    }
    return c.json(result)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// Delete user
app.delete('/users/:id', async (c) => {
  const id = c.req.param('id')
  try {
    const result = await c.env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id).run()
    if (result.meta.changes === 0) {
      return c.json({ error: 'User not found' }, 404)
    }
    return c.json({ message: 'Deleted successfully' })
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

export default app
