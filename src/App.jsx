import AppRoutes from './routes/AppRoutes';
import SkipLink from './features/auth/components/SkipLink';

export default function App() {
  return (
    <>
      <SkipLink />
      <main id="main-content">
        <AppRoutes />
      </main>
    </>
  );
}