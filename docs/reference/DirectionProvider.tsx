import { DirectionProvider, Slider } from "crayons.css";
import "crayons.css/styles.css";

export default function Volume() {
  return (
    <DirectionProvider direction="rtl">
      <Slider lang="ar" dir="rtl" label="مستوى الصوت" defaultValue={65} showValue />
    </DirectionProvider>
  );
}
