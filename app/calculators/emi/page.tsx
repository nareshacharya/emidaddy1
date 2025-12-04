import EMICalculator from './EMICalculator';

export async function generateStaticParams() {
  return [];
}

export default function EMIPage() {
  return <EMICalculator />;
}
