import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="w-full p-6 space-y-4 bg-background">
      <ChatMessage
        role="user"
        content="What is photosynthesis?"
        timestamp="2:30 PM"
      />
      <ChatMessage
        role="assistant"
        content="Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of sugar. It's essential for life on Earth as it provides the oxygen we breathe and forms the base of the food chain."
        timestamp="2:30 PM"
      />
      <ChatMessage
        role="user"
        content="Can you explain it in simpler terms?"
        timestamp="2:31 PM"
      />
    </div>
  );
}
