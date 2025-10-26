# Component Library Documentation

## UI Components

### Button

Un componente button riutilizzabile con diverse varianti e stati.

#### Props

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}
```

#### Usage

```tsx
import { Button } from '@components/ui/Button'

// Basic usage
<Button>Click me</Button>

// With variant
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="danger">Danger Button</Button>

// With size
<Button size="sm">Small Button</Button>
<Button size="md">Medium Button</Button>
<Button size="lg">Large Button</Button>

// With loading state
<Button loading>Loading...</Button>

// Disabled
<Button disabled>Disabled Button</Button>
```

#### Variants

- **primary**: Blue background, white text
- **secondary**: Gray background, dark text
- **ghost**: Transparent background, hover effect
- **danger**: Red background, white text

#### Sizes

- **sm**: Small padding and text
- **md**: Medium padding and text (default)
- **lg**: Large padding and text

### Input

Un componente input con supporto per label, errori e icone.

#### Props

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}
```

#### Usage

```tsx
import { Input } from '@components/ui/Input'

// Basic usage
<Input placeholder="Enter text" />

// With label
<Input label="Name" placeholder="Enter your name" />

// With error
<Input 
  label="Email" 
  error="Invalid email address"
  placeholder="Enter email"
/>

// With helper text
<Input 
  label="Password" 
  helperText="Must be at least 8 characters"
  type="password"
/>

// With icons
<Input 
  leftIcon={<SearchIcon />}
  placeholder="Search..."
/>
```

#### Features

- **Label**: Optional label above the input
- **Error State**: Red border and error message
- **Helper Text**: Gray text below input (hidden when error)
- **Icons**: Left and right icon support
- **Validation**: Built-in error styling

## Design Tokens

### Colors

```css
/* Primary */
--primary-50: #eff6ff
--primary-500: #3b82f6
--primary-600: #2563eb
--primary-700: #1d4ed8

/* Gray */
--gray-50: #f9fafb
--gray-500: #6b7280
--gray-900: #111827

/* Status */
--success-500: #10b981
--warning-500: #f59e0b
--error-500: #ef4444
```

### Typography

```css
/* Font Family */
font-family: 'Inter', system-ui, sans-serif

/* Font Sizes */
text-xs: 0.75rem
text-sm: 0.875rem
text-base: 1rem
text-lg: 1.125rem
text-xl: 1.25rem
text-2xl: 1.5rem
text-3xl: 1.875rem

/* Font Weights */
font-normal: 400
font-medium: 500
font-semibold: 600
font-bold: 700
```

### Spacing

```css
/* Spacing Scale */
space-1: 0.25rem
space-2: 0.5rem
space-3: 0.75rem
space-4: 1rem
space-6: 1.5rem
space-8: 2rem
space-12: 3rem
space-16: 4rem
```

## Utility Classes

### Layout

```css
/* Flexbox */
.flex
.flex-col
.flex-row
.items-center
.justify-center
.justify-between

/* Grid */
.grid
.grid-cols-1
.grid-cols-2
.grid-cols-3
.grid-cols-4
.gap-4
.gap-6
.gap-8
```

### Spacing

```css
/* Padding */
.p-4
.px-4
.py-2
.pt-4
.pb-4
.pl-4
.pr-4

/* Margin */
.m-4
.mx-auto
.my-4
.mt-4
.mb-4
.ml-4
.mr-4
```

### Colors

```css
/* Background */
.bg-white
.bg-gray-50
.bg-primary-500
.bg-success-500
.bg-warning-500
.bg-error-500

/* Text */
.text-gray-900
.text-gray-600
.text-gray-500
.text-primary-600
.text-success-600
.text-warning-600
.text-error-600
```

### Borders

```css
/* Border */
.border
.border-gray-200
.border-primary-500
.border-success-500
.border-warning-500
.border-error-500

/* Border Radius */
.rounded
.rounded-md
.rounded-lg
.rounded-full
```

### Shadows

```css
/* Shadow */
.shadow-sm
.shadow
.shadow-md
.shadow-lg
.shadow-xl
```

## Best Practices

### Component Design

1. **Single Responsibility**: Each component should have one clear purpose
2. **Composition**: Use composition over inheritance
3. **Props Interface**: Define clear TypeScript interfaces
4. **Default Values**: Provide sensible defaults
5. **Accessibility**: Include ARIA attributes and keyboard navigation

### Styling

1. **Tailwind First**: Use Tailwind classes when possible
2. **Custom CSS**: Only for complex animations or unique styles
3. **Responsive**: Design mobile-first
4. **Dark Mode**: Support both light and dark themes
5. **Consistency**: Use design tokens consistently

### Testing

1. **Unit Tests**: Test component behavior and props
2. **Accessibility Tests**: Test keyboard navigation and screen readers
3. **Visual Tests**: Test different states and variants
4. **Integration Tests**: Test component interactions

## Examples

### Form Component

```tsx
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  return (
    <form className="space-y-4">
      <Input
        label="Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        required
      />
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        required
      />
      <Input
        label="Message"
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
        multiline
        rows={4}
      />
      <Button type="submit" variant="primary">
        Send Message
      </Button>
    </form>
  )
}
```

### Card Component

```tsx
export const ProjectCard = ({ project }) => {
  return (
    <div className="card card--hover p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {project.name}
      </h3>
      <p className="text-gray-600 mb-4">
        {project.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="badge badge--success">
          {project.status}
        </span>
        <span className="text-sm text-gray-500">
          €{project.budget.toLocaleString()}
        </span>
      </div>
    </div>
  )
}
```
