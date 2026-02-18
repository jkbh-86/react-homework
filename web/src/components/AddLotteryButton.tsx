import '../styles/AddLotteryButton.css';

interface Props {
  onClick: (e: any) => void;
}

function AddLotteryButton({ onClick}: Props) {
  return (
    <button className="AddLotteryButton AddLotteryButton--BottomRight" onClick={e => onClick(e)}>
      <span className="AddLotteryButton__Icon">+</span>
      <span className="AddLotteryButton__Text">Add Lottery</span>
    </button>
  );
}

export default AddLotteryButton;