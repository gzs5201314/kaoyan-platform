interface ProgressBarProps {
  progress: number;
  color?: 'primary' | 'accent' | 'success';
  height?: number;
  showLabel?: boolean;
}

const colorMap = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600',
  accent: 'bg-gradient-to-r from-accent-400 to-accent-500',
  success: 'bg-gradient-to-r from-green-400 to-green-500',
};

export default function ProgressBar({
  progress,
  color = 'primary',
  height = 8,
  showLabel = true,
}: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className={`w-full bg-gray-100 rounded-full overflow-hidden`} style={{ height: `${height}px` }}>
        <div
          className={`${colorMap[color]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(progress, 100)}%`, height: '100%' }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-gray-500 mt-1 text-right">{Math.round(progress)}%</p>
      )}
    </div>
  );
}
