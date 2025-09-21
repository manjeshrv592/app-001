import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAButton {
  text: string;
  variant?: "default" | "outline";
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
}

interface CTAButtonsProps {
  buttons: CTAButton[];
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const CTAButtons: React.FC<CTAButtonsProps> = ({
  buttons,
  orientation = "horizontal",
  className
}) => {
  const containerClasses = orientation === "horizontal" 
    ? "flex flex-col sm:flex-row gap-3 sm:gap-4"
    : "flex flex-col gap-3";

  const renderButton = (button: CTAButton, index: number) => {
    const buttonContent = (
      <>
        {button.text}
        {button.icon && button.icon}
      </>
    );

    const buttonClasses = cn(
      "font-semibold px-6 sm:px-8 py-4 sm:py-6 text-fluid-base sm:text-fluid-lg rounded-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto cursor-pointer",
      button.variant === "outline" 
        ? "border-2 border-purple-300 text-purple-700 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-900/20"
        : "bg-blue-600 hover:bg-blue-700 !text-white shadow-lg hover:shadow-xl"
    );

    if (button.href) {
      return (
        <Button
          key={index}
          size="lg"
          variant={button.variant || "default"}
          className={buttonClasses}
          asChild
        >
          <a href={button.href}>
            {buttonContent}
          </a>
        </Button>
      );
    }

    return (
      <Button
        key={index}
        size="lg"
        variant={button.variant || "default"}
        className={buttonClasses}
        onClick={button.onClick}
      >
        {buttonContent}
      </Button>
    );
  };

  return (
    <div className={cn(containerClasses, className)}>
      {buttons.map((button, index) => renderButton(button, index))}
    </div>
  );
};

export default CTAButtons;
