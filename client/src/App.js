export function Square({ value }) {
  return <button className="square">{value}</button>;
}

export default function Board() {
  return (
    <>
      <div className="board-row">
        <Square value="1" />
        <Square value="" />
        <Square value="" />
      </div>
      <div className="board-row">
        <Square value="" />
        <Square value="" />
        <Square value="" />
      </div>
      <div className="board-row">
        <Square value="" />
        <Square value="" />
        <Square value="" />
      </div>
    </>
  );
}
