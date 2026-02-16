import "./App.css";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";

function App() {
  const [date, setDate] = useState(new Date());

  return (
    <>
      <div className="p-10">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="p-10">
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
          <CardContent>This is the content of the card. </CardContent>
        </Card>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          captionLayout="dropdown"
          fromYear={1900}
          toYear={2100}
          className="rounded-lg border"
        />
      </div>
    </>
  );
}

export default App;
