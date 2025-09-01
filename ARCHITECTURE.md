# 🏗️ Arquitetura Angular 20 - DDD Simplificado

Esta aplicação segue uma arquitetura moderna baseada em **Domain-Driven Design (DDD) simplificado** e **Feature Modules** usando standalone components do Angular 20.

## 📁 Estrutura de Diretórios

```
src/app/
├── core/                    # 🔧 Core Layer - Funcionalidades fundamentais
│   ├── guards/             # Guards de rota (auth, role-based)
│   │   └── auth.guard.ts
│   └── services/           # Services globais da aplicação
│       ├── auth.service.ts
│       └── theme.service.ts
│
├── shared/                  # 🔄 Shared Layer - Componentes reutilizáveis
│   ├── components/         # Componentes UI reutilizáveis
│   │   ├── button/
│   │   └── card/
│   ├── pipes/              # Pipes customizados
│   │   └── common.pipes.ts
│   └── utils/              # Utilitários e helpers
│       └── common.utils.ts
│
├── features/               # 🎯 Features Layer - Módulos de domínio
│   ├── auth/              # Domínio de Autenticação
│   │   └── login/
│   ├── dashboard/         # Domínio do Dashboard
│   │   ├── home/
│   │   └── layout/
│   └── error/             # Domínio de Tratamento de Erros
│       └── not-found/
│
├── app.config.ts          # Configuração da aplicação
├── app.routes.ts          # Roteamento principal
├── app.component.ts       # Componente raiz
└── main.ts                # Bootstrap da aplicação
```

## 🎯 Camadas da Arquitetura

### 1. **Core Layer** 🔧
**Responsabilidade**: Funcionalidades fundamentais e serviços globais

- **Guards**: Proteção de rotas e controle de acesso
- **Services**: Estado global, autenticação, temas
- **Interceptors**: HTTP interceptors (quando necessário)

```typescript
// Exemplo: AuthService com Signals
export class AuthService {
  private readonly _authState = signal<AuthState>({...});
  public readonly user = computed(() => this._authState().user);
  public readonly isAuthenticated = computed(() => this._authState().isAuthenticated);
}
```

### 2. **Shared Layer** 🔄
**Responsabilidade**: Componentes, pipes e utilitários reutilizáveis

- **Components**: Componentes UI que podem ser usados em múltiplas features
- **Pipes**: Transformações de dados reutilizáveis
- **Utils**: Funções utilitárias e helpers

```typescript
// Exemplo: ButtonComponent reutilizável
@Component({
  selector: 'app-button',
  template: `<button [mat-button]="variant">{{ text() }}</button>`
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('basic');
  readonly text = input<string>('');
  readonly clicked = output<void>();
}
```

### 3. **Features Layer** 🎯
**Responsabilidade**: Módulos de domínio específicos da aplicação

Cada feature representa um domínio de negócio:
- **auth/**: Autenticação e autorização
- **dashboard/**: Painel principal e métricas
- **error/**: Tratamento de erros e páginas de fallback

```typescript
// Exemplo: Estrutura de uma feature
features/auth/
├── login/
│   ├── login.component.ts
│   ├── login.component.html
│   └── login.component.scss
├── register/
└── index.ts (barrel exports)
```

## 🚀 Principais Tecnologias e Padrões

### **Angular 20 Features**
- ✅ **Standalone Components**: Sem NgModules
- ✅ **Signals**: Estado reativo nativo
- ✅ **Native Control Flow**: `@if`, `@for`, `@switch`
- ✅ **Input/Output Signals**: Nova API para props
- ✅ **Lazy Loading**: Componentes carregados sob demanda

### **Material Design 3**
- ✅ **Tokens de Design**: Variáveis CSS semânticas
- ✅ **Tema Dinâmico**: Suporte a light/dark/auto
- ✅ **Componentes Modernos**: Mat-components atualizados

### **Padrões de Arquitetura**
- ✅ **DDD Simplificado**: Organização por domínios
- ✅ **CQRS Implícito**: Separação de leitura/escrita
- ✅ **Dependency Injection**: Injeção de dependências nativa
- ✅ **Functional Guards**: Guards como funções

## 🛠️ Boas Práticas Implementadas

### **State Management**
```typescript
// ✅ Usando Signals para estado reativo
private readonly _currentTheme = signal<Theme>('auto');
public readonly currentTheme = computed(() => {
  return this._currentTheme() === 'auto' 
    ? this.getSystemPreference() 
    : this._currentTheme();
});
```

### **Lazy Loading**
```typescript
// ✅ Componentes lazy-loaded por domínio
{
  path: 'dashboard',
  loadComponent: () => import('./features/dashboard/layout/dashboard-layout.component')
    .then(m => m.DashboardLayoutComponent)
}
```

### **Type Safety**
```typescript
// ✅ Interfaces para contratos bem definidos
export interface User {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: 'admin' | 'user';
}
```

### **Reactive Forms**
```typescript
// ✅ Formulários reativos com validação moderna
private initializeForm(): void {
  this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
}
```

## 🔄 Fluxo de Dados

```
User Interaction → Component Signal → Service Signal → State Update → UI Reactive Update
```

1. **User Interaction**: Usuário interage com o componente
2. **Component Signal**: Componente atualiza signals locais
3. **Service Signal**: Service atualiza estado global
4. **State Update**: Estado é persistido (localStorage, API)
5. **UI Reactive Update**: Interface atualiza automaticamente

## 📦 Barrel Exports

Cada camada possui um arquivo `index.ts` para facilitar imports:

```typescript
// core/index.ts
export * from './services/auth.service';
export * from './guards/auth.guard';

// shared/index.ts  
export * from './components/button/button.component';
export * from './utils/common.utils';

// Usage
import { AuthService, authGuard } from './core';
import { ButtonComponent } from './shared';
```

## 🚦 Roteamento Hierárquico

```typescript
export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login') }
    ]
  },
  {
    path: 'dashboard', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/layout'),
    children: [
      { path: 'home', loadComponent: () => import('./features/dashboard/home') }
    ]
  }
];
```

## 🎨 Theming System

Sistema de temas baseado em Material Design 3:

```scss
// Tokens CSS para temas
:root {
  --mat-sys-primary: #2196f3;
  --mat-sys-on-primary: #ffffff;
  --mat-sys-surface: #ffffff;
}

[data-theme="dark"] {
  --mat-sys-primary: #a855f7;
  --mat-sys-surface: #121212;
}
```

## 🔧 Scripts Úteis

```bash
# Desenvolvimento
npm start                    # Inicia dev server
npm run build               # Build de produção
npm test                    # Executa testes
npm run lint                # Executa linting

# Estrutura
npm run analyze             # Analisa bundle size
npm run test:coverage       # Cobertura de testes
```

## 📈 Próximos Passos

1. **🔄 State Management**: Implementar NgRx ou Akita se necessário
2. **🧪 Testing**: Adicionar testes unitários e e2e
3. **📊 Monitoring**: Integrar analytics e error tracking
4. **🚀 PWA**: Implementar service workers
5. **🌐 I18n**: Adicionar internacionalização

---

**Esta arquitetura foi projetada para escalar de forma organizada e manter alta produtividade da equipe de desenvolvimento.** 🚀
