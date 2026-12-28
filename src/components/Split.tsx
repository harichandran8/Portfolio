import { Fragment } from "react";
/** Word-by-word mask reveal. Screen readers get the plain sentence. */
export default function Split({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, i) => (
          <Fragment key={i}>
            <span className="w"><span style={{ "--i": i + offset } as React.CSSProperties}>{w}</span></span>{" "}
          </Fragment>
        ))}
      </span>
    </>
  );
}
