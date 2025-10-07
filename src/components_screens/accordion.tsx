import { ReactNode, useState } from "react";

type AccordionProps = {
    title: string;
    children: ReactNode;
};

export function Accordion({ title, children }: AccordionProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ margin: "10px 0", width:"100%" }} className="accordion_body">
            <div className="accordion__title"
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}
            </div>

            {isOpen && (
                <div style={{
                    padding: "10px",
                    borderRadius: "10px"
                }}>
                    {children}
                </div>
            )}
        </div>
    );
}
