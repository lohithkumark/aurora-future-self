const FutureAvatarVisual = () => {
  return (
    <div
      className="
        mt-6
        rounded-3xl
        bg-gradient-to-br
        from-cyan-500/10
        to-violet-500/10
        p-6
        text-center
      "
    >
      <div
        className="
          mx-auto
          h-36
          w-36
          rounded-full
          bg-gradient-to-br
          from-cyan-400
          to-violet-500
        "
      />

      <h3 className="mt-5 text-2xl font-bold">
        Future You
      </h3>

      <p className="mt-2 text-gray-400">
        Age 30 • Peak Wellness State
      </p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-cyan-400 font-bold">
            94
          </p>
          <p className="text-xs text-gray-400">
            Health
          </p>
        </div>

        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-green-400 font-bold">
            Low
          </p>
          <p className="text-xs text-gray-400">
            Risk
          </p>
        </div>

        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-violet-400 font-bold">
            +8
          </p>
          <p className="text-xs text-gray-400">
            Years
          </p>
        </div>
      </div>
    </div>
  );
};

export default FutureAvatarVisual;