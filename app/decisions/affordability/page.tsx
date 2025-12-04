import AffordabilityWizard from './AffordabilityWizard';

export async function generateStaticParams() {
  return [{}];
}

export default function AffordabilityPage() {
  return <AffordabilityWizard />;
}
