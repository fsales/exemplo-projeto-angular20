# 🚀 Angular 20 + Material Design 3 - Guia de Desenvolvimento

Este projeto utiliza **Angular 20.2.1** com **Material Design 3** e **Tailwind CSS** seguindo arquitetura **DDD simplificada**.

## 📋 Índice
- [🏗️ Criando Novos Componentes](#️-criando-novos-componentes)
- [👨‍💼 Passo-a-Passo: Cadastro de Cliente](#-passo-a-passo-cadastro-de-cliente)
- [🎯 Tipos de Componentes](#-tipos-de-componentes)
- [📁 Estrutura de Pastas](#-estrutura-de-pastas)
- [⚡ Scripts Disponíveis](#-scripts-disponíveis)
- [🎨 Sistema de Estilos](#-sistema-de-estilos)
- [🔒 Sistema de Autenticação](#-sistema-de-autenticação)

---

## 🏗️ Criando Novos Componentes

> **💡 Dica**: Use sempre o **Angular CLI** para criar componentes. Ele já configura automaticamente como standalone components e cria todos os arquivos necessários.

### 1. **Componente Compartilhado (Shared)**
Para componentes reutilizáveis em toda a aplicação:

```bash
# 1. Criar componente compartilhado usando Angular CLI
ng generate component shared/components/[nome-componente] --standalone

# 2. O Angular CLI criará automaticamente todos os arquivos necessários:
# - [nome-componente].component.ts
# - [nome-componente].component.html  
# - [nome-componente].component.scss
# - [nome-componente].component.spec.ts
```

#### **Template do Componente Shared:**
```typescript
// src/app/shared/components/exemplo/exemplo.component.ts
import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type ExemploVariant = 'primary' | 'secondary' | 'tertiary';

@Component({
  selector: 'app-exemplo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './exemplo.component.html',
  styleUrls: ['./exemplo.component.scss']
})
export class ExemploComponent {
  // Inputs usando nova API de signals (SEM decorators)
  readonly title = input<string>('');
  readonly variant = input<ExemploVariant>('primary');
  readonly disabled = input<boolean>(false);
  readonly icon = input<string>('');
  
  // Outputs usando nova API (SEM decorators)
  readonly clicked = output<void>();
  
  // Métodos
  onButtonClick(): void {
    if (!this.disabled()) {
      this.clicked.emit();
    }
  }
  
  getButtonClasses(): string {
    const classes: string[] = ['custom-button'];
    
    if (this.variant()) {
      classes.push(`variant-${this.variant()}`);
    }
    
    return classes.join(' ');
  }
}
```

#### **Template HTML (Material + Tailwind):**
```html
<!-- src/app/shared/components/exemplo/exemplo.component.html -->
<div class="flex items-center gap-4 p-4">
  <button 
    mat-raised-button
    color="primary"
    [disabled]="disabled()"
    [class]="getButtonClasses()"
    (click)="onButtonClick()">
    
    @if (icon()) {
      <mat-icon class="mr-2">{{ icon() }}</mat-icon>
    }
    {{ title() }}
  </button>
</div>
```

#### **Estilos SCSS (Material Design 3 First):**
```scss
// src/app/shared/components/exemplo/exemplo.component.scss
:host {
  display: block;
  
  .custom-button {
    background: var(--mat-sys-primary);
    color: var(--mat-sys-on-primary);
    border-radius: var(--mat-sys-shape-corner-medium);
    
    &.variant-secondary {
      background: var(--mat-sys-secondary);
      color: var(--mat-sys-on-secondary);
    }
    
    &.variant-tertiary {
      background: var(--mat-sys-tertiary);
      color: var(--mat-sys-on-tertiary);
    }
  }
}
```

#### **3. Adicionar ao Barrel Export:**
```typescript
// src/app/shared/index.ts
export * from './components/exemplo/exemplo.component';
```

---

### 2. **Componente de Feature (Domínio)**
Para componentes específicos de um domínio de negócio:

```bash
# 1. Criar componente de feature usando Angular CLI
ng generate component features/pessoas/presentation/list/pessoas-list --standalone

# Ou criar toda a estrutura do domínio:
ng generate component features/pessoas/presentation/list/pessoas-list --standalone
ng generate component features/pessoas/presentation/form/pessoa-form --standalone
ng generate component features/pessoas/presentation/detail/pessoa-detail --standalone

# O Angular CLI criará automaticamente:
# - Estrutura de pastas
# - Todos os arquivos necessários (.ts, .html, .scss, .spec.ts)
# - Já configurado como standalone component
```

#### **Template do Componente de Feature:**
```typescript
// src/app/features/pessoas/presentation/list/pessoas-list.component.ts
import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

interface Pessoa {
  readonly id: string;
  readonly nome: string;
  readonly email: string;
  readonly telefone: string;
}

@Component({
  selector: 'app-pessoas-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './pessoas-list.component.html',
  styleUrls: ['./pessoas-list.component.scss']
})
export class PessoasListComponent {
  private readonly router = inject(Router);
  
  // Estado local usando signals (SEM mutate)
  private readonly _pessoas = signal<Pessoa[]>([]);
  private readonly _loading = signal(false);
  
  // Propriedades computadas readonly
  readonly pessoas = this._pessoas.asReadonly();
  readonly isLoading = this._loading.asReadonly();
  readonly totalPessoas = computed(() => this._pessoas().length);
  
  // Configuração da tabela
  readonly displayedColumns = ['nome', 'email', 'telefone', 'actions'];
  
  constructor() {
    this.loadPessoas();
  }
  
  private async loadPessoas(): Promise<void> {
    this._loading.set(true);
    
    try {
      // Simular carregamento de dados
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockData: Pessoa[] = [
        { id: '1', nome: 'João Silva', email: 'joao@email.com', telefone: '(11) 99999-9999' },
        { id: '2', nome: 'Maria Santos', email: 'maria@email.com', telefone: '(11) 88888-8888' }
      ];
      
      this._pessoas.set(mockData);
    } catch (error) {
      console.error('Erro ao carregar pessoas:', error);
    } finally {
      this._loading.set(false);
    }
  }
  
  onAddPessoa(): void {
    this.router.navigate(['/dashboard/pessoas/novo']);
  }
  
  onEditPessoa(pessoa: Pessoa): void {
    this.router.navigate(['/dashboard/pessoas', pessoa.id, 'editar']);
  }
  
  onViewPessoa(pessoa: Pessoa): void {
    this.router.navigate(['/dashboard/pessoas', pessoa.id]);
  }
}
```

#### **Template HTML da Feature (Control Flow Nativo):**
```html
<!-- src/app/features/pessoas/presentation/list/pessoas-list.component.html -->
<div class="p-6 max-w-7xl mx-auto">
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <h1 class="text-3xl font-bold" style="color: var(--mat-sys-on-surface)">
        Pessoas
      </h1>
      <p class="text-sm mt-2" style="color: var(--mat-sys-on-surface-variant)">
        Total: {{ totalPessoas() }} pessoas cadastradas
      </p>
    </div>
    
    <button 
      mat-fab
      extended
      color="primary"
      (click)="onAddPessoa()">
      <mat-icon>add</mat-icon>
      Nova Pessoa
    </button>
  </div>

  <!-- Tabela -->
  <mat-card>
    <mat-card-content>
      @if (isLoading()) {
        <div class="flex justify-center items-center h-64">
          <mat-spinner></mat-spinner>
        </div>
      } @else {
        <table mat-table [dataSource]="pessoas()" class="w-full">
          <!-- Nome Column -->
          <ng-container matColumnDef="nome">
            <th mat-header-cell *matHeaderCellDef>Nome</th>
            <td mat-cell *matCellDef="let pessoa">{{ pessoa.nome }}</td>
          </ng-container>

          <!-- Email Column -->
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>E-mail</th>
            <td mat-cell *matCellDef="let pessoa">{{ pessoa.email }}</td>
          </ng-container>

          <!-- Telefone Column -->
          <ng-container matColumnDef="telefone">
            <th mat-header-cell *matHeaderCellDef>Telefone</th>
            <td mat-cell *matCellDef="let pessoa">{{ pessoa.telefone }}</td>
          </ng-container>

          <!-- Actions Column -->
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Ações</th>
            <td mat-cell *matCellDef="let pessoa">
              <div class="flex gap-2">
                <button 
                  mat-icon-button
                  (click)="onViewPessoa(pessoa)">
                  <mat-icon>visibility</mat-icon>
                </button>
                <button 
                  mat-icon-button
                  (click)="onEditPessoa(pessoa)">
                  <mat-icon>edit</mat-icon>
                </button>
              </div>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      }
    </mat-card-content>
  </mat-card>
</div>
```

#### **4. Adicionar Rotas (Lazy Loading):**
```typescript
// src/app/app.routes.ts - Adicionar dentro das children do dashboard
{
  path: 'pessoas',
  children: [
    {
      path: '',
      loadComponent: () => import('./features/pessoas/presentation/list/pessoas-list.component')
        .then(m => m.PessoasListComponent)
    },
    {
      path: 'novo',
      loadComponent: () => import('./features/pessoas/presentation/form/pessoa-form.component')
        .then(m => m.PessoaFormComponent)
    },
    {
      path: ':id',
      loadComponent: () => import('./features/pessoas/presentation/detail/pessoa-detail.component')
        .then(m => m.PessoaDetailComponent)
    },
    {
      path: ':id/editar',
      loadComponent: () => import('./features/pessoas/presentation/form/pessoa-form.component')
        .then(m => m.PessoaFormComponent)
    }
  ]
}
```

---

## 👨‍💼 Passo-a-Passo: Cadastro de Cliente

### **Exemplo Prático Completo**
Vamos criar um módulo de **Clientes** seguindo as convenções do projeto.

---

### **📂 Passo 1: Criar Estrutura de Pastas**

```bash
# Criar toda a estrutura de uma vez
mkdir -p src/app/features/clientes/domain/entities
mkdir -p src/app/features/clientes/infrastructure/services
mkdir -p src/app/features/clientes/presentation/form

# Windows
mkdir src\app\features\clientes\domain\entities
mkdir src\app\features\clientes\infrastructure\services
mkdir src\app\features\clientes\presentation\form
```

---

### **🏗️ Passo 2: Criar Entidade (Domain)**

**📄 Arquivo:** `src/app/features/clientes/domain/entities/cliente.entity.ts`

```typescript
export interface Cliente {
  readonly id: string;
  readonly nome: string;
  readonly email: string;
  readonly telefone: string;
  readonly ativo: boolean;
}

export interface CreateClienteRequest {
  readonly nome: string;
  readonly email: string;
  readonly telefone: string;
}
```

---

### **🛠️ Passo 3: Criar Service (Infrastructure)**

**📄 Arquivo:** `src/app/features/clientes/infrastructure/services/cliente.service.ts`

```typescript
import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private _clientes = signal<Cliente[]>([
    { id: '1', nome: 'João Silva', email: 'joao@email.com', telefone: '(11) 99999-9999', ativo: true }
  ]);

  getAll(): Observable<Cliente[]> {
    return of(this._clientes()).pipe(delay(500));
  }

  create(dados: CreateClienteRequest): Observable<Cliente> {
    const novoCliente: Cliente = {
      ...dados,
      id: Date.now().toString(),
      ativo: true
    };
    this._clientes.update(lista => [...lista, novoCliente]);
    return of(novoCliente).pipe(delay(800));
  }
}
```

---

### **📝 Passo 4: Criar Componente de Formulário**

**📄 Arquivo:** `src/app/features/clientes/presentation/form/cliente-form.component.ts`

```typescript
import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ClienteService } from '../../infrastructure/services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.scss']
})
export class ClienteFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly clienteService = inject(ClienteService);

  readonly loading = signal(false);
  
  readonly form = this.fb.group({
    nome: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.form.valid) {
      this.loading.set(true);
      
      this.clienteService.create(this.form.value as any).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/clientes']);
        },
        error: () => this.loading.set(false)
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/dashboard/clientes']);
  }
}
```

**📄 Arquivo:** `src/app/features/clientes/presentation/form/cliente-form.component.html`

```html
<div class="p-6 max-w-2xl mx-auto">
  <mat-card>
    <mat-card-header>
      <mat-card-title>Novo Cliente</mat-card-title>
    </mat-card-header>
    
    <mat-card-content>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
        
        <mat-form-field>
          <mat-label>Nome</mat-label>
          <input matInput formControlName="nome">
        </mat-form-field>

        <mat-form-field>
          <mat-label>E-mail</mat-label>
          <input matInput type="email" formControlName="email">
        </mat-form-field>

        <mat-form-field>
          <mat-label>Telefone</mat-label>
          <input matInput formControlName="telefone">
        </mat-form-field>

        <div class="flex gap-4 mt-4">
          <button type="button" mat-stroked-button (click)="onCancel()">
            Cancelar
          </button>
          <button type="submit" mat-raised-button color="primary" [disabled]="form.invalid || loading()">
            Salvar
          </button>
        </div>
      </form>
    </mat-card-content>
  </mat-card>
</div>
```

**📄 Arquivo:** `src/app/features/clientes/presentation/form/cliente-form.component.scss`

```scss
:host {
  display: block;
  
  .mat-mdc-card {
    background: var(--mat-sys-surface);
    color: var(--mat-sys-on-surface);
  }
}
```

---

### **🚦 Passo 5: Adicionar Rotas**

**📝 EDITAR:** `src/app/app.routes.ts`

```typescript
// Localizar a seção children do dashboard e ADICIONAR:

{
  path: 'dashboard',
  loadComponent: () => import('./features/dashboard/layout/dashboard-layout-simple.component')
    .then(m => m.DashboardLayoutComponent),
  canActivate: [authGuard],
  children: [
    {
      path: 'home',
      loadComponent: () => import('./features/dashboard/home/home').then(m => m.Home)
    },
    
    // ➕ ADICIONAR estas linhas:
    {
      path: 'clientes/novo',
      loadComponent: () => import('./features/clientes/presentation/form/cliente-form.component')
        .then(m => m.ClienteFormComponent)
    },
    
    {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
    }
  ]
}
```

---

### **🔗 Passo 6: Adicionar Link no Menu**

**📝 EDITAR:** `src/app/features/dashboard/layout/dashboard-layout-simple.component.html`

```html
<!-- Localizar a seção de navegação e ADICIONAR: -->

<mat-nav-list>
  <a mat-list-item routerLink="/dashboard/home">
    <mat-icon>home</mat-icon>
    Home
  </a>
  
  <!-- ➕ ADICIONAR esta linha: -->
  <a mat-list-item routerLink="/dashboard/clientes/novo">
    <mat-icon>person_add</mat-icon>
    Novo Cliente
  </a>
</mat-nav-list>
```

---

### **✅ Resultado Final**

**🌐 URLs criadas:**
- `/dashboard/clientes/novo` - Formulário de cadastro

**📁 Arquivos criados:**
- `cliente.entity.ts` - Tipos TypeScript
- `cliente.service.ts` - Lógica de negócio
- `cliente-form.component.ts` - Componente
- `cliente-form.component.html` - Template
- `cliente-form.component.scss` - Estilos

**📝 Arquivos editados:**
- `app.routes.ts` - Rota adicionada
- `dashboard-layout-simple.component.html` - Menu atualizado

**🧪 Como testar:**
1. `npm start`
2. Login: qualquer@email.com / 123456
3. Clicar em "Novo Cliente" no menu
4. Preencher formulário e salvar

---

## 📋 Template Rápido para Novos Módulos

**Para criar qualquer novo módulo (ex: Produtos):**

1. **Substituir** `clientes` por `produtos` nos caminhos
2. **Substituir** `Cliente` por `Produto` nos tipos
3. **Criar** mesma estrutura de pastas
4. **Adicionar** rota em `app.routes.ts`
5. **Adicionar** link no menu do dashboard

**Exemplo para Produtos:**
```bash
# 1. Estrutura
mkdir -p src/app/features/produtos/domain/entities
mkdir -p src/app/features/produtos/infrastructure/services  
mkdir -p src/app/features/produtos/presentation/form

# 2. Rota
/dashboard/produtos/novo

# 3. Menu
<a mat-list-item routerLink="/dashboard/produtos/novo">
  <mat-icon>inventory</mat-icon>
  Novo Produto
</a>
```

---

## 🎯 Tipos de Componentes

### **Shared Components** 🔄
- **Localização**: `src/app/shared/components/`
- **Propósito**: Reutilizáveis em toda aplicação
- **Exemplos**: Button, Card, Modal, Loading
- **Características**: Sem lógica de negócio, apenas UI

### **Feature Components** 🎯
- **Localização**: `src/app/features/[domain]/presentation/`
- **Propósito**: Específicos de um domínio
- **Exemplos**: PessoasList, ProdutoForm, RelatorioChart
- **Características**: Contém lógica de negócio

### **Layout Components** 🏠
- **Localização**: `src/app/features/[feature]/layout/`
- **Propósito**: Estrutura e navegação
- **Exemplos**: DashboardLayout, AuthLayout
- **Características**: Container para outros componentes

---

## 📁 Estrutura de Pastas

```
src/app/
├── core/                    # 🔧 Funcionalidades fundamentais
│   ├── guards/
│   └── services/
├── shared/                  # 🔄 Componentes reutilizáveis
│   ├── components/
│   ├── pipes/
│   └── utils/
├── features/               # 🎯 Domínios de negócio
│   ├── auth/
│   ├── dashboard/
│   └── [novo-dominio]/
│       ├── domain/         # Entidades e regras de negócio
│       ├── infrastructure/ # Services, APIs, repositories
│       └── presentation/   # Componentes de UI
│           ├── list/
│           ├── form/
│           └── detail/
```

---

## ⚡ Scripts Disponíveis

```bash
# Desenvolvimento
npm start                    # Inicia servidor de desenvolvimento
npm run build               # Build de produção

# Testes
npm test                    # Executa testes unitários

# Qualidade de código
npm run lint               # Executa ESLint
```

---

## 🎨 Sistema de Estilos

### **Hierarquia de Estilos (Material First):**
1. **🎨 Angular Material 20**: Cores, temas, componentes nativos
2. **⚡ Tailwind CSS**: Layout, spacing, utilitários visuais
3. **🎯 SCSS Custom**: Casos específicos

### **❌ NUNCA Fazer:**
- NÃO usar `ngClass` → Use `[class]` bindings
- NÃO usar `ngStyle` → Use `[style]` bindings
- NÃO usar `*ngIf`, `*ngFor` → Use `@if`, `@for`
- NÃO usar `@Input()`, `@Output()` → Use `input()`, `output()`
- NÃO definir `standalone: true` → É padrão no Angular 20

### **✅ Tokens Material Design 3:**
```scss
// ✅ Use tokens do Material Design 3
background: var(--mat-sys-primary);
color: var(--mat-sys-on-primary);
border: 1px solid var(--mat-sys-outline);

// ❌ Não use cores hardcoded
background: #2196f3; /* Evite */
```

### **✅ Classes Tailwind (Layout e Spacing):**
```html
<!-- ✅ Layout e spacing -->
<div class="flex flex-col gap-6 p-6 max-w-4xl mx-auto">

<!-- ✅ Responsividade -->
<div class="w-full md:w-1/2 lg:w-1/3">

<!-- ✅ Override Material quando necessário -->
<mat-card class="!rounded-xl !shadow-lg">
```

---

## 🔒 Sistema de Autenticação

### **Guards Disponíveis:**
- **`authGuard`**: Protege rotas autenticadas (`/dashboard/*`)
- **`guestGuard`**: Protege rotas de guests (`/auth/*`)

### **Uso em Rotas:**
```typescript
// Rota protegida
{
  path: 'dashboard',
  canActivate: [authGuard],
  children: [...]
}

// Rota apenas para usuários não logados
{
  path: 'auth/login',
  canActivate: [guestGuard],
  loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
}
```

### **AuthService - Signals:**
```typescript
// Injetar service
private readonly authService = inject(AuthService);

// Verificar autenticação
const isAuthenticated = this.authService.isAuthenticated();

// Dados do usuário
const user = this.authService.user();

// Loading state
const isLoading = this.authService.isLoading();
```

---

## 🚀 Início Rápido

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm start

# 3. Abrir no navegador
# http://localhost:4200
```

### **Login de Teste:**
- **Email**: qualquer email válido
- **Senha**: qualquer senha com 6+ caracteres

---

## 🎯 Comandos Práticos para Windows

### **Criar novo módulo rapidamente:**
```cmd
REM 1. Criar entidade e service manualmente
mkdir src\app\features\[NOME]\domain\entities
mkdir src\app\features\[NOME]\infrastructure\services

REM 2. Criar componentes com Angular CLI
ng generate component features/[NOME]/presentation/form/[nome]-form --standalone
ng generate component features/[NOME]/presentation/list/[nome]-list --standalone

REM 3. Criar arquivos de domínio manualmente:
REM - [nome].entity.ts (interfaces TypeScript)
REM - [nome].service.ts (lógica de negócio)
```

### **Testar aplicação:**
```cmd
REM Iniciar servidor
npm start

REM Abrir no navegador: http://localhost:4200
REM Login: qualquer@email.com / 123456
```

---

## 📚 Recursos Adicionais

- [📖 Documentação Angular 20](https://angular.dev)
- [🎨 Material Design 3](https://m3.material.io/)
- [⚡ Tailwind CSS](https://tailwindcss.com/)
- [🏗️ Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)

---

**Desenvolvido com ❤️ usando Angular 20 + Material Design 3 + Tailwind CSS**
