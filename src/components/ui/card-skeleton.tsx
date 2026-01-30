import { Skeleton } from './skeleton';
import { cn } from '@/lib/utils';

interface CardSkeletonProps {
  className?: string;
  showIcon?: boolean;
  showImage?: boolean;
  lines?: number;
}

const CardSkeleton = ({
  className,
  showIcon = true,
  showImage = false,
  lines = 3,
}: CardSkeletonProps) => {
  return (
    <div
      className={cn(
        'bg-card rounded-2xl p-6 shadow-card border border-border',
        className
      )}
    >
      {showImage && (
        <Skeleton className="w-full h-48 rounded-xl mb-5" />
      )}
      
      {showIcon && (
        <Skeleton className="w-14 h-14 rounded-xl mb-5" />
      )}
      
      <Skeleton className="h-6 w-3/4 mb-3" />
      
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn(
              'h-4',
              i === lines - 1 ? 'w-2/3' : 'w-full'
            )}
          />
        ))}
      </div>
      
      <Skeleton className="h-4 w-20 mt-5" />
    </div>
  );
};

interface TestimonialSkeletonProps {
  className?: string;
}

const TestimonialSkeleton = ({ className }: TestimonialSkeletonProps) => {
  return (
    <div
      className={cn(
        'bg-card rounded-2xl p-8 md:p-12 text-center border border-border',
        className
      )}
    >
      <div className="flex justify-center mb-6">
        <Skeleton className="w-20 h-20 rounded-full" />
      </div>
      
      <div className="space-y-3 mb-6">
        <Skeleton className="h-5 w-full mx-auto" />
        <Skeleton className="h-5 w-5/6 mx-auto" />
        <Skeleton className="h-5 w-4/6 mx-auto" />
      </div>
      
      <Skeleton className="h-5 w-32 mx-auto mb-2" />
      <Skeleton className="h-4 w-24 mx-auto" />
    </div>
  );
};

interface SectionHeaderSkeletonProps {
  className?: string;
}

const SectionHeaderSkeleton = ({ className }: SectionHeaderSkeletonProps) => {
  return (
    <div className={cn('text-center space-y-4', className)}>
      <Skeleton className="h-8 w-40 mx-auto rounded-full" />
      <Skeleton className="h-10 w-80 mx-auto" />
      <Skeleton className="h-6 w-96 mx-auto" />
    </div>
  );
};

export { CardSkeleton, TestimonialSkeleton, SectionHeaderSkeleton };
