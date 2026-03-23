import {Menu, MenuItem } from "@mui/material";
import { useTheme } from "@mui/material/styles";

interface IProps {
    anchorEl: HTMLElement | null
    setAnchorEl: React.Dispatch<React.SetStateAction<HTMLElement | null>>
}

export const NavMenu = ({anchorEl, setAnchorEl}: IProps) => {
  const theme = useTheme()
  const open = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

    return (
         <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            slotProps={{
              list: {
                "aria-labelledby": "basic-button",
                 sx:{ backgroundColor:"grey", color: theme.palette.primary.main, padding: '0'}
              },
            }}
           
          >
            <MenuItem divider onClick={handleClose}>Обо мне</MenuItem>
            <MenuItem divider onClick={handleClose}>Скилы</MenuItem>
            <MenuItem onClick={handleClose}>Контакты</MenuItem>
          </Menu>
    )
}