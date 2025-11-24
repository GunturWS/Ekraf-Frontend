import PageMeta from "../../../components/Admin/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../../components/Admin/auth/SignInForm";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="EKRAF Bontang"
        description="This is React.js SignIn Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
