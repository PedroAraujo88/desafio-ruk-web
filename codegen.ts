// web/codegen.ts
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'http://localhost:3000/graphql', 
  documents: 'graphql/**/*.graphql', 
  generates: {
    // 💡 CONFIGURAÇÃO: GERA APENAS TIPOS E O GQL DOCUMENT (que o Apollo usa)
    './src/gql/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
      ],
      config: {
        skipTypename: true,
      },
    },
  },
};

export default config;