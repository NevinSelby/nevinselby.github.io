import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/Section';

const NotFound = () => (
    <PageHeader label="404" title="Page not found" intro="This link doesn't go anywhere. Try the home page or the projects instead.">
        <Link to="/" className={buttonVariants({})}><ArrowLeft className="w-4 h-4" /> Back home</Link>
    </PageHeader>
);

export default NotFound;
