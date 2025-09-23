const FormField = ({ label, name, type, register, error, className = "" }) => (
  <div className="form-control w-full">
    <label className="label">
      <span className="label-text font-medium text-gray-700">{label}</span>
    </label>
    <input
      type={type}
      placeholder={label}
      className={`input w-full rounded-xl border-green-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white/90 text-gray-800 placeholder-gray-400 ${className}`}
      {...register(name)}
    />
    {error && <span className="text-error text-xs mt-1">{error.message}</span>}
  </div>
);

export default FormField;
