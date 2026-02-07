import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { RedirectToSignIn, SignedOut, SignedIn } from '@clerk/nextjs'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="flex min-h-screen bg-black text-white">
          <AdminSidebar />
          <main className="flex-1 p-6 lg:p-8 overflow-y-auto w-full">
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
          </main>
        </div>
      </SignedIn>
    </>
  )
}
