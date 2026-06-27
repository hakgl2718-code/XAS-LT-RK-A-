import { useRouter } from 'next/navigation'; // En üste ekle

// Bileşen içinde:
const router = useRouter();

// Butonun onClick kısmı:
onClick={async () => {
  await signInWithGoogle();
  router.push('/dashboard'); // Güvenli yönlendirme
}}