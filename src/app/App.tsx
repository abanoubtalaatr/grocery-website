import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { appRouter } from '@/routes/router'

export default function App() {
  return (
    <>
      <Toaster
        position="top-center"
        closeButton
        richColors
        className="font-sans"
        toastOptions={{
          className: 'font-sans',
        }}
      />
      <RouterProvider router={appRouter} />
    </>
  )
}
