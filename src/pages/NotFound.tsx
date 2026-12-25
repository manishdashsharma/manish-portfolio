import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

const NotFound = () => (
  <MainLayout title="This island doesn't exist">
    <div className="page-gutter py-14 flex flex-wrap items-center gap-10">
      <img src="/island/mixi.webp" alt="Mixi waving" width="180" height="180" />
      <div>
        <p className="mb-5 text-base font-semibold">The page you followed has moved or was never built.</p>
        <Link to="/" className="btn bg-ink text-white">
          Back to the main island
        </Link>
      </div>
    </div>
  </MainLayout>
);

export default NotFound;
