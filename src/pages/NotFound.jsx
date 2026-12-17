import { motion } from 'framer-motion';
import { ArrowLeft, Home as HomeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="gradient-border-card rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center"
      >
        <p className="text-6xl sm:text-7xl font-extrabold text-gradient-accent">404</p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="w-full sm:w-auto">
            <Button variant="primary" size="md" className="w-full">
              <HomeIcon className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Button>
          </Link>
          <Button
            onClick={() => window.history.back()}
            variant="ghost"
            size="md"
            className="w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </Button>
        </div>
      </motion.div>
    </main>
  );
}
