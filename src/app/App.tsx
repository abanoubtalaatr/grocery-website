import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { appRouter } from '@/routes/router'
import { store } from '@/store/store'

export default function App() {
  return (
    <Provider store={store}>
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
    </Provider>
  )
}
