import type { Metadata } from 'next'
import { LoginView } from '@/components/login-view'

export const metadata: Metadata = { title: 'Вхід до особистого кабінету', description: 'Демонстраційний frontend-вхід до кабінету Spicy.', robots: { index: false, follow: false }, alternates: { canonical: '/login' } }

export default function LoginPage() { return <LoginView /> }
