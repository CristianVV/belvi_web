import React, { useState } from 'react'
import { Input, Textarea, Select } from '../ui/Input'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

const industryOptions = [
  { value: 'beauty', label: 'Belleza y Estética' },
  { value: 'health', label: 'Salud y Bienestar' },
  { value: 'pharma', label: 'Farmacéutico / Biotech' },
  { value: 'retail', label: 'Retail / E-commerce' },
  { value: 'other', label: 'Otro' },
]

const projectTypeOptions = [
  { value: 'ai', label: 'Agentes de IA / Chatbots' },
  { value: 'automation', label: 'Automatización de procesos' },
  { value: 'marketing', label: 'Marketing digital (Ads, SEO, RRSS)' },
  { value: 'development', label: 'Desarrollo web / app' },
  { value: 'branding', label: 'Estrategia de marca' },
  { value: 'consulting', label: 'Consultoría digital' },
  { value: 'unsure', label: 'No estoy seguro/a - necesito orientación' },
]

const budgetOptions = [
  { value: 'under3k', label: 'Menos de 3.000 EUR' },
  { value: '3k-10k', label: '3.000 - 10.000 EUR' },
  { value: '10k-25k', label: '10.000 - 25.000 EUR' },
  { value: '25k-50k', label: '25.000 - 50.000 EUR' },
  { value: 'over50k', label: 'Más de 50.000 EUR' },
  { value: 'unsure', label: 'No lo sé todavía' },
]

const sourceOptions = [
  { value: 'google', label: 'Búsqueda en Google' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'referral', label: 'Recomendación de alguien' },
  { value: 'returning', label: 'Ya os conocíamos' },
  { value: 'other', label: 'Otro' },
]

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  industry: string
  projectType: string
  budget: string
  description: string
  source: string
}

interface FormErrors {
  [key: string]: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    projectType: '',
    budget: '',
    description: '',
    source: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }
    if (!formData.company.trim()) {
      newErrors.company = 'La empresa es obligatoria'
    }
    if (!formData.industry) {
      newErrors.industry = 'Seleccionad un sector'
    }
    if (!formData.projectType) {
      newErrors.projectType = 'Seleccionad un tipo de proyecto'
    }
    if (!formData.budget) {
      newErrors.budget = 'Seleccionad un rango de presupuesto'
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Contadnos vuestro reto'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  if (isSubmitted) {
    return (
      <Card variant="glass" className="p-8 text-center">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">¡Mensaje enviado!</h3>
        <p className="text-white/60 mb-6">
          Gracias por contactar con nosotros. Os responderemos en menos de 24 horas con opciones de horario para la llamada.
        </p>
        <p className="text-belvi-peach text-sm">Revisad vuestro email (y la carpeta de spam)</p>
      </Card>
    )
  }

  return (
    <Card variant="glass" className="p-8">
      <h3 className="text-xl font-bold text-white mb-2">Contadnos sobre vuestro proyecto</h3>
      <p className="text-white/50 text-sm mb-8">
        Cuanta más información compartáis, mejor preparados llegaremos a la llamada.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Input
            label="Nombre completo *"
            name="name"
            placeholder="Ej: María García"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input
            label="Email profesional *"
            name="email"
            type="email"
            placeholder="Ej: maria@vuestra-empresa.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Input
            label="Teléfono"
            name="phone"
            placeholder="Ej: +34 612 345 678"
            value={formData.phone}
            onChange={handleChange}
            helperText="Solo si preferís que os llamemos directamente"
          />
          <Input
            label="Nombre de la empresa *"
            name="company"
            placeholder="Ej: Clínica Estética Bella"
            value={formData.company}
            onChange={handleChange}
            error={errors.company}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Select
            label="Sector *"
            name="industry"
            placeholder="Seleccionad vuestro sector"
            options={industryOptions}
            value={formData.industry}
            onChange={handleChange}
            error={errors.industry}
          />
          <Select
            label="Tipo de proyecto *"
            name="projectType"
            placeholder="¿Qué necesitáis?"
            options={projectTypeOptions}
            value={formData.projectType}
            onChange={handleChange}
            error={errors.projectType}
          />
        </div>

        <Select
          label="Presupuesto aproximado *"
          name="budget"
          placeholder="Seleccionad un rango"
          options={budgetOptions}
          value={formData.budget}
          onChange={handleChange}
          error={errors.budget}
        />

        <Textarea
          label="Contadnos vuestro mayor reto ahora mismo *"
          name="description"
          placeholder="Ej: Tenemos un Instagram con 50K seguidores pero la agenda sigue vacía. Necesitamos convertir followers en clientes reales..."
          value={formData.description}
          onChange={handleChange}
          error={errors.description}
          helperText="Sed específicos. Cuanto más entendamos, mejor os ayudaremos."
        />

        <Select
          label="¿Cómo nos habéis conocido?"
          name="source"
          placeholder="Seleccionad una opción"
          options={sourceOptions}
          value={formData.source}
          onChange={handleChange}
        />

        <div className="pt-4">
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Enviar y Agendar Llamada'}
          </Button>
        </div>

        <p className="text-white/30 text-xs text-center">
          Al enviar este formulario, aceptáis nuestra{' '}
          <a href="/privacidad" className="text-belvi-peach/60 hover:text-belvi-peach">
            política de privacidad
          </a>{' '}
          y que os contactemos para hablar sobre vuestro proyecto. Sin spam, lo prometemos.
        </p>
      </form>
    </Card>
  )
}
