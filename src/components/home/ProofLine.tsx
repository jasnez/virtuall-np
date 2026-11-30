import { Container } from "@/components/primitives/Container";

export function ProofLine({ text }: { text: string }): React.JSX.Element | null {
  if (!text.trim()) return null;
  return (
    <div className="border-y border-rule bg-paper">
      <Container>
        <p className="max-w-lead py-6 font-serif text-lead text-ink">{text}</p>
      </Container>
    </div>
  );
}
