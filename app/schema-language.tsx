"use client";
import {useBengali} from "./language";
export default function SchemaLanguage({english,bengali}:{english:React.ReactNode;bengali:React.ReactNode}){
 return useBengali() ? bengali : english;
}
