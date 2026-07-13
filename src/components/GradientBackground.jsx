import { useTheme } from '../context/ThemeContext';

export default function GradientBackground() {
  const { theme } = useTheme();

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
      {/* Subtle Mesh Grid */}
      <div className={`absolute inset-0 opacity-[0.03] ${
        theme === 'dark' 
          ? 'bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]' 
          : 'bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]'
        } [background-size:40px_40px]`} 
      />

      {/* Floating Radial Glows */}
      <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 bg-sky-500 animate-pulse`} />
      <div className={`absolute top-1/2 right-10 w-80 h-80 rounded-full blur-3xl opacity-15 bg-blue-600`} />
      
      {/* Dynamic bottom glow depending on theme */}
      <div className={`absolute -bottom-40 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-10 bg-indigo-500`} />
    </div>
  );
}
