import { Icon } from "@/ui/components/atoms/icon";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 px-10">
      <div className="flex flex-col items-center gap-4">
        <div className="glass-pill flex h-20 w-20 items-center justify-center rounded-[20px]">
          <Icon name="spotify" size={36} className="text-glass-accent" />
        </div>
        <div className="text-center">
          <h1 className="text-xl font-semibold text-[#ffffffe8]">
            Spotify Glass
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#ffffff80]">
            Conecta tu cuenta para controlar
            <br />
            tu música desde el escritorio
          </p>
        </div>
      </div>

      <button
        onClick={onLogin}
        className="glass-pill flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 cursor-pointer text-sm font-medium text-[#ffffffdd] transition-all duration-200 hover:bg-white/[0.06] active:scale-[0.98]"
      >
        <Icon name="spotify" size={18} className="text-glass-accent" />
        Conectar con Spotify
      </button>
    </div>
  );
}
