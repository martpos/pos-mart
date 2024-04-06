import { Card, CardDescription, CardHeader, CardTitle } from "@/components";

interface Props {
  className: string;
}

export function Complete({ className }: Props) {
  return (
    <Card className={`xl:max-w-[300px] shadow-none h-fit ${className}`}>
      <CardHeader>
        <CardTitle>Complete your profile</CardTitle>
        <CardDescription>
          Customize your account to your liking and maximize your experience.
          From profile settings to privacy preferences, you are in complete
          control. Modify the settings to your needs and change the privacy to
          manage who can see your information. Make your account truly reflect
          who you are and how you want to interact with our platform.
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
