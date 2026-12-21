import { useState } from "react";
import { Button, Crayons, DatePicker, DirectionProvider, Fieldset, Form } from "crayons.css";

export default function Calendar() {
  const params = new URLSearchParams(location.search);
  const [locked, setLocked] = useState(false);
  const [date, setDate] = useState("2024-02-29");
  const [changes, setChanges] = useState(0);
  const [sent, setSent] = useState("");
  const [min, setMin] = useState(params.get("min") ?? undefined);
  const [errors] = useState(params.has("invalid") ? { show: "Stage unavailable" } : undefined);
  return (
    <Crayons color="purple">
      <Form
        id="shows"
        errors={errors}
        onReset={(event) => locked && event.preventDefault()}
        onFormSubmit={(values) => setSent(JSON.stringify(values))}
      >
        <DatePicker
          label="Show date"
          name="show"
          defaultValue={params.get("date") ?? "2024-02-29"}
          min={min}
          max={params.get("max") ?? undefined}
          disabled={params.has("disabled")}
          onValueChange={() => setChanges((count) => count + 1)}
        />
        <output aria-label="Changes">{changes}</output>
        <Button onClick={() => setLocked(!locked)}>Lock reset</Button>
        <Button type="reset">Reset show</Button>
        <Button type="submit">Save show</Button>
        <output aria-label="Submitted">{sent}</output>
        <Fieldset legend="Old gigs" disabled>
          <DatePicker label="Last concert" name="past" defaultValue="1970-01-01" />
        </Fieldset>
      </Form>
      <form id="studio">
        <Button type="reset">Reset studio</Button>
      </form>
      <DatePicker
        label="Répétition"
        name="rehearsal"
        defaultValue="2024-12-31"
        form="studio"
        locale="fr-FR"
        lang="fr"
        weekStartsOn={1}
        placeholder="Choisir une date"
        labels={{
          clear: "Effacer",
          today: "Aujourd’hui",
          previousMonth: "Mois précédent",
          nextMonth: "Mois suivant",
          close: "Fermer",
        }}
      />
      <DirectionProvider direction="rtl">
        <DatePicker label="Encore" value={date} onValueChange={setDate} locale="ar-EG" />
      </DirectionProvider>
      <DatePicker label="Read back" value={date} />
      <Button onClick={() => setMin("2024-06-21")}>Limit dates</Button>
      <Button onClick={() => setDate(date === "2024-10-05" ? "2024-02-29" : "2024-10-05")}>
        Reschedule
      </Button>
    </Crayons>
  );
}
