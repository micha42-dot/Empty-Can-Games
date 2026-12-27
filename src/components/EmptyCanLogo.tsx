interface EmptyCanLogoProps {
  className?: string;
  label?: string;
  bgColor?: string;
  fgColor?: string;
}

export function EmptyCanLogo({
  className = 'h-9 w-9',
  label = 'Empty Can Games Logo',
  bgColor = '#FFFFFF',
  fgColor = '#000000',
}: EmptyCanLogoProps) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      role="img"
      aria-label={label}
      className={`shrink-0 ${className}`}
    >
      {/* Inverted colored square ground */}
      <rect width="1000" height="1000" fill={bgColor} />

      {/* Outer tilted top lid rim */}
      <path
        fill={fgColor}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M276 118C330 82 478 96 626 149C776 202 894 286 882 342C872 390 738 402 562 344C386 286 238 202 246 154C250 134 260 126 276 118ZM292 156C286 186 404 260 568 314C730 368 846 356 850 330C854 298 746 218 614 170C476 119 298 124 292 156Z"
      />

      {/* Lower rim lip highlight curving across the front edge */}
      <path
        fill={fgColor}
        d="M262 204C306 266 420 332 566 376C672 408 776 414 854 394C806 428 696 428 548 384C408 342 300 282 252 224Z"
      />

      {/* Inner left lid rim crescent */}
      <path
        fill={fgColor}
        d="M294 178C338 164 410 166 458 176C422 180 388 198 378 222C434 270 546 318 656 338C526 330 392 276 318 218C300 204 288 190 294 178Z"
      />

      {/* Pull-tab silhouette with finger-hole cutout */}
      <path
        fill={fgColor}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M402 162C440 144 508 158 564 188C616 216 644 252 626 272C606 296 532 280 470 244C414 212 380 174 402 162ZM432 180C424 192 444 208 472 210C500 212 518 198 510 184C502 172 452 166 432 180Z"
      />

      {/* Drink-opening highlight right of pull-tab */}
      <path
        fill={fgColor}
        d="M604 228C676 250 750 294 794 338C744 322 682 292 622 256C604 244 596 234 604 228Z"
      />

      {/* Left shoulder sharp vertical rim blade */}
      <path
        fill={fgColor}
        d="M248 194L158 298L82 640L90 644L178 326L252 226Z"
      />

      {/* Lower-left tapered highlight */}
      <path
        fill={fgColor}
        d="M188 446L102 890L114 892L206 490Z"
      />

      {/* Diagonal crease mark */}
      <path
        fill={fgColor}
        d="M196 392L220 392L230 418L408 568L404 574L212 432Z"
      />

      {/* Right crushed body highlight — exact bold outer contour reaching bottom edge */}
      <path
        fill={fgColor}
        d="M848 378C872 422 886 488 878 546C870 608 836 658 818 718C798 784 744 838 724 888L716 1000H638L678 892L648 842L676 792L774 762L660 588L706 576L760 604L796 582L778 556L782 512L802 486L736 494L752 474L798 444L654 444L694 476L624 474L610 412L848 378Z"
      />

      {/* Upper-right shoulder angular dent cutouts punched back to background color */}
      <path
        fill={bgColor}
        d="M652 444L798 444L766 482L694 474Z"
      />
      <path
        fill={bgColor}
        d="M666 484L778 486L762 522L774 556L746 572L688 554L704 514Z"
      />
      <path
        fill={bgColor}
        d="M610 412L664 410L694 474L620 474Z"
      />
      <path
        fill={bgColor}
        d="M610 474L694 474L670 546L612 516Z"
      />
    </svg>
  );
}
