# Centro MEV - Landing Page

Uma landing page moderna e responsiva para o Centro MEV - Cursos de Capacitação Veterinária, desenvolvida com Next.js, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades

- **Design Responsivo**: Otimizado para dispositivos móveis, tablets e desktops
- **Performance**: Built com Next.js 15 e Turbopack para máxima velocidade
- **TypeScript**: Código type-safe para maior confiabilidade
- **Componentes Reutilizáveis**: Arquitetura modular e escalável
- **SEO Otimizado**: Estrutura semântica e meta tags apropriadas

## 📋 Seções da Landing Page

1. **Hero Section**: Apresentação principal com call-to-action
2. **Sobre**: Benefícios e diferenciais do Centro MEV
3. **Cursos**: Grid de cursos veterinários com informações detalhadas
4. **Depoimentos**: Feedback de médicos veterinários
5. **FAQ**: Perguntas frequentes sobre os cursos
6. **Contato**: Formas de entrar em contato (WhatsApp, Instagram)

## 🛠️ Tecnologias Utilizadas

- **Framework**: Next.js 15
- **Linguagem**: TypeScript
- **Styling**: Tailwind CSS 4
- **Desenvolvimento**: Turbopack
- **Qualidade**: ESLint + Prettier

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css      # Estilos globais
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página inicial
├── components/
│   ├── Button.tsx       # Botão reutilizável
│   ├── CourseCard.tsx   # Card de curso
│   ├── Footer.tsx       # Rodapé
│   ├── Header.tsx       # Cabeçalho com navegação
│   └── TestimonialCard.tsx # Card de depoimento
└── lib/
    └── data.ts          # Dados mock estruturados
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre no diretório
cd centro-mev

# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:3000`

## 📦 Scripts Disponíveis

```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build para produção
npm run start      # Servidor de produção
npm run lint       # Verificação de código
```

## 🎨 Customização

### Dados do Negócio
O arquivo `src/lib/data.ts` contém:
- ✅ **Informações reais** da empresa veterinária (extraídas do Instagram @centromev)
- ⚠️ **Placeholders** para cursos, depoimentos e instrutores
- ℹ️ **FAQ genérico** baseado nas informações disponíveis

**Para obter dados reais:** Entre em contato via WhatsApp +55 75 9 8113-5587

### Estilo Visual
- **Cores**: Personalize no `tailwind.config.js`
- **Tipografia**: Ajuste em `src/app/globals.css`
- **Layout**: Modifique os componentes individuais

### Imagens
Substitua os placeholders em `public/images/` pelas imagens reais:
- Fotos dos cursos veterinários
- Fotos dos médicos veterinários (depoimentos)
- Logotipo do Centro MEV

## 🔄 Migração para Dados Dinâmicos

Para migrar para um sistema com banco de dados:

1. **Configurar Banco**: PostgreSQL/MySQL/Supabase
2. **ORM**: Prisma ou Drizzle
3. **API Routes**: Criar endpoints em `app/api/`
4. **Substituir Imports**: Trocar dados estáticos por fetch da API

## 📱 Responsividade

O design é mobile-first e funciona perfeitamente em:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔒 Boas Práticas Implementadas

- ✅ TypeScript para type safety
- ✅ Componentes funcionais reutilizáveis
- ✅ Props tipadas com interfaces
- ✅ Separation of concerns (UI/Data)
- ✅ Semantic HTML
- ✅ Acessibilidade básica
- ✅ Performance otimizada

## 📄 Licença

Este projeto foi desenvolvido para fins demonstrativos e educacionais.

---

**Desenvolvido com ❤️ para o Centro MEV - Cursos de Capacitação Veterinária**
