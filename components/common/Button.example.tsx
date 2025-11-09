import { Download, Send, Trash2 } from "lucide-react";
import Button from "./Button";

const ButtonExample = () => {
  return (
    <div>
      {" "}
      <Button>Default Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button leftIcon={<Download className="h-4 w-4" />}>Download</Button>
      <Button rightIcon={<Send className="h-4 w-4" />} loading>
        Sending...
      </Button>
      <Button variant="destructive" leftIcon={<Trash2 className="h-4 w-4" />}>
        Delete Account
      </Button>
      <Button size="icon" variant="ghost">
        <Trash2 className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default ButtonExample;
