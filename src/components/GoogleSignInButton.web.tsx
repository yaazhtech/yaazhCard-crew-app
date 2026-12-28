import { GoogleLogin } from '@react-oauth/google';
import { useWindowDimensions } from 'react-native';

type Props = {
  onSuccess: (idToken: string) => void;
};

export default function GoogleSignInButton({ onSuccess }: Props) {
  const { width } = useWindowDimensions();
  // match the width of the inputs inside the card
  const buttonWidth = Math.min(width - 40, 420) - 50;

  return (
    <GoogleLogin
      onSuccess={(response) => {
        if (response.credential) {
          onSuccess(response.credential);
        }
      }}
      onError={() => console.error('Google Sign-In failed')}
      theme="outline"
      size="large"
      shape="pill"
      text="continue_with"
      logo_alignment="center"
      width={buttonWidth}
    />
  );
}