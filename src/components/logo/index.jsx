import PropTypes from 'prop-types';
// @mui
import { useTheme } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';

// @project
import LogoMain from './LogoMain';
import LogoIcon from './LogoIcon';
import { APP_DEFAULT_PATH } from '@/config';
import RouterLink from '@/components/Link';
import { generateFocusStyle } from '@/utils/generateFocusStyle';
import { FaUniregistry } from 'react-icons/fa6';
import { IconBleach, IconTopologyStarRing2 } from '@tabler/icons-react';

/***************************  MAIN - LOGO  ***************************/

export default function LogoSection({ isIcon, sx, to }) {
  const theme = useTheme();

  return (
    <RouterLink to={!to ? APP_DEFAULT_PATH : to} style={{ textDecoration: 'none' }}>
      {/* <ButtonBase disableRipple sx={{ ...sx, '&:focus-visible': generateFocusStyle(theme.palette.primary.main) }} aria-label="logo">
        {isIcon ? <LogoIcon /> : <LogoMain />}logo
      </ButtonBase> */}
      <div className="d-flex align-items-center">
        <IconTopologyStarRing2 size={28} style={{ color: '#911fc9' }} />
        <h4 className="mb-0 ms-2" style={{ color: '#911fc9' }}>
          <b>Unikely</b>
        </h4>
      </div>
    </RouterLink>
  );
}

LogoSection.propTypes = { isIcon: PropTypes.bool, sx: PropTypes.any, to: PropTypes.string };
