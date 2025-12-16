import { useSession, signIn, signOut } from "next-auth/react"

export default function LoginButton() {
  const { data: session } = useSession()

  if (session) {
    return (
      <div>
        <p>Conectado como {session.user.email}</p>
        <button onClick={() => signOut()}>Cerrar sesión</button>
      </div>
    )
  }

  return <button onClick={() => signIn('google')}>Iniciar sesión con Google</button>
}
