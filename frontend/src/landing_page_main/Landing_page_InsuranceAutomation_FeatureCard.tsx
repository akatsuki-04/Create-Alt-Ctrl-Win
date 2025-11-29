
type FeatureCardProps = {
  title: string;
  text: string;
};

/* Reusable Feature Card */
function FeatureCard({ title, text }: FeatureCardProps) {
  return (
    <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
      <h3 className="font-semibold text-slate-800 mb-1">{title}</h3>
      <p className="text-slate-600 text-sm">{text}</p>
    </div>
  );
}
export default FeatureCard;
