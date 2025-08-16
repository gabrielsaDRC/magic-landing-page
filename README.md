# CCG Qualifiers - Magic the Gathering

Site oficial dos torneios classificatórios CCG Qualifiers para Magic the Gathering.

## 🚀 Deploy

Este site está configurado para deploy no GitHub Pages usando gh-pages com domínio personalizado.

### Configuração do Domínio

O site está configurado para usar o domínio `elt4ccg.com.br` com os seguintes registros DNS:

```
A    elt4ccg.com.br    185.199.108.153
A    elt4ccg.com.br    185.199.109.153  
A    elt4ccg.com.br    185.199.110.153
A    elt4ccg.com.br    185.199.111.153
CNAME www.elt4ccg.com.br elt4ccg.com.br
```

### Como fazer o deploy

1. **Criar repositório no GitHub**
2. **Fazer push do código**
3. **Fazer o primeiro deploy:**
   ```bash
   npm run deploy
   ```
4. **Configurar GitHub Pages:**
   - Vá em Settings > Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Folder: / (root)
5. **Configurar domínio personalizado:**
   - Em Settings > Pages > Custom domain
   - Digite: `elt4ccg.com.br`
   - Marque "Enforce HTTPS"

### Deploy manual

Para fazer deploy das alterações, execute:

```bash
npm run deploy
```

Este comando irá:
1. Fazer o build da aplicação
2. Fazer push dos arquivos para a branch `gh-pages`
3. O GitHub Pages atualizará automaticamente o site

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📝 Configuração do Google Forms

Lembre-se de atualizar a URL do Google Forms no arquivo `src/App.tsx`:

```javascript
// Substitua YOUR_FORM_ID pelo ID real do seu formulário
window.open('https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform', '_blank');
```

## 🎨 Tecnologias Utilizadas

- React + TypeScript
- Tailwind CSS
- Vite
- Lucide React (ícones)
- GitHub Pages
- GitHub Actions (CI/CD)