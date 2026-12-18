import { redirect } from "next/navigation";
import { FICHA_HOME } from "@/lib/ficha";

export default function FichaIndex() {
  redirect(FICHA_HOME);
}
