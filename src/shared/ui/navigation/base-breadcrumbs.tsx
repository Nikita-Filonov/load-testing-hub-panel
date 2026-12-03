import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export type BreadcrumbItem = {
  to: string;
  label: string;
};

export function BaseBreadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <Breadcrumbs
      aria-label="Breadcrumb"
      maxItems={2}
      separator={<NavigateNextIcon fontSize="small" />}
      sx={{ color: 'inherit' }}
    >
      {items.map(({ to, label }, index) =>
        index === items.length - 1 ? (
          <Typography key={to} aria-current="page" color="inherit">
            {label}
          </Typography>
        ) : (
          <Link key={to} to={to} component={RouterLink} color="inherit" underline="hover">
            {label}
          </Link>
        )
      )}
    </Breadcrumbs>
  );
}
