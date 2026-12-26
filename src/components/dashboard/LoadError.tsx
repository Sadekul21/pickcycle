import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import PageTitle from "./PageTitle";

type Props = {
  title: string;
};

export default function LoadError({ title }: Props) {
  return (
    <>
      <PageTitle>{title}</PageTitle>
      <MessageBox
        title="This page didn’t load"
        text="Check your connection and try again."
      >
        <RetryButton />
      </MessageBox>
    </>
  );
}
