import { type SchemaTypeDefinition } from 'sanity'
import post from './post'
import project from './project'
import author from './author'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [post, project, author],
}
