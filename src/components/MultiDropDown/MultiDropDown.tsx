import React, {useEffect, useMemo, useRef, useState} from "react";
import "./MultiDropDown.scss";

export interface Option {
   label : string;
   value : string;
}

interface MultiDropDownProps {
   options : Option[];
   placeholder?: string;
}

const MultiDropDown : React.FC < MultiDropDownProps > = ({
   options,
   placeholder = "Select...",
}) => {
   const [isOpen, setIsOpen] = useState(false);
   const [allOptions, setAllOptions] = useState < Option[] > (options);
   const [selected, setSelected] = useState < Option[] > ([]);
   const [inputValue, setInputValue] = useState("");

   const wrapperRef = useRef < HTMLDivElement > (null);
   const selectedValueSet = useMemo(() => new Set(selected.map((s) => s.value)), [selected]);

   useEffect(() => {
      const handleClickOutside = (e : MouseEvent) => {
         if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
            setIsOpen(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   const toggleSelect = (option : Option) => {
      const isAlreadySelected = selectedValueSet.has(option.value);
      const updated = isAlreadySelected
         ? selected.filter((s) => s.value !== option.value)
         : [
               ...selected,
               option
         ];
      setSelected(updated);
      // setIsOpen(false);
   };

   const handleKeyDown = (e : React.KeyboardEvent < HTMLInputElement >) => {
      const trimmed = inputValue.trim();
      if (e.key === "Enter" && trimmed !== "") {
         e.preventDefault();
         const newOption : Option = {
            label: trimmed,
            value: trimmed
         };
         if (!allOptions.find((o) => o.value === trimmed)) {
            setAllOptions([
               ...allOptions,
               newOption
            ]);
         }
         toggleSelect(newOption);
         // setInputValue("");
      }
   };

   return (
      <div className="multi-dropdown" ref={wrapperRef}>
         <div
            className={`multi-dropdown__control ${isOpen
            ? "multi-dropdown__control--open"
            : ""}`}
            onClick={() => setIsOpen(!isOpen)}>
            <input
               type="text"
               placeholder={selected.length === 0
               ? placeholder
               : ""}
               value={inputValue}
               onChange={(e) => setInputValue(e.target.value)}
               onKeyDown={handleKeyDown}/>
            <span
               className={`multi-dropdown__indicator ${isOpen
               ? "multi-dropdown__indicator--open"
               : ""}`}>
               ▾
            </span>
         </div>

         {isOpen && (
               <div className="multi-dropdown__menu">
                  {allOptions.map((option) => (
                     <div
                        key={option.value}
                        className={`multi-dropdown__option ${selectedValueSet.has(option.value)
                        ? "multi-dropdown__option--selected"
                        : ""}`}
                        onClick={() => toggleSelect(option)}>
                        {option.label}
                        {selectedValueSet.has(option.value) && (
                           <span className="multi-dropdown__check">✔</span>
                        )}
                     </div>
                  ))}
                  {allOptions.length === 0 && (
                     <div className="multi-dropdown__empty">No options</div>
                  )}
               </div>
         )}
      </div>
   );
};

export default MultiDropDown;
