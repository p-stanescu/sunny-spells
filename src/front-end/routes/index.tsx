import { createFileRoute, useNavigate } from '@tanstack/react-router';

import { SplashScreen } from '../components/organisms/splash-screen/splashScreen.tsx';

export const Route = createFileRoute('/')({
  component: SplashRoute,
});

function SplashRoute() {
  const navigate = useNavigate();

  return (
    <SplashScreen
      onComplete={() => {
        void navigate({ to: '/home', replace: true });
      }}
    />
  );
}
