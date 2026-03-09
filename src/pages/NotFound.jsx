import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import PageContainer from '../components/layout/PageContainer'

function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-14">
      <PageContainer className="w-full text-center">
        <p className="text-6xl font-bold text-slate-200 sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900 sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/">Go to Home</Button>
          <Button to="/explore" variant="secondary">Explore</Button>
        </div>
      </PageContainer>
    </section>
  )
}

export default NotFound
