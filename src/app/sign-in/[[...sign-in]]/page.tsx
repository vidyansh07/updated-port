import { SignIn } from '@clerk/nextjs'
import { FadeIn } from '@/components/layout/FadeIn'

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <FadeIn>
        <SignIn 
            appearance={{
                elements: {
                    rootBox: "mx-auto",
                    card: "bg-gray-900 border border-gray-800 text-white",
                    headerTitle: "text-white",
                    headerSubtitle: "text-gray-400",
                    socialButtonsBlockButton: "bg-gray-800 border-gray-700 text-white hover:bg-gray-700",
                    dividerLine: "bg-gray-700",
                    dividerText: "text-gray-400",
                    formFieldLabel: "text-gray-300",
                    formFieldInput: "bg-gray-950 border-gray-700 text-white",
                    footerActionText: "text-gray-400",
                    footerActionLink: "text-purple-400 hover:text-purple-300"
                }
            }}
        />
      </FadeIn>
    </div>
  )
}
