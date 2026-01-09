import {
  Avatar,
  Box,
  Divider,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import PeopleIcon from '@mui/icons-material/People';
import MailIcon from '@mui/icons-material/Mail';
import NoteIcon from '@mui/icons-material/Note';

const typeConfig = (theme, type) => {
  switch (type) {
    case 'call':
      return {
        color: theme.palette.primary.main,
        bgColor: theme.palette.primary.light,
        icon: <PhoneIcon fontSize="small" />,
      };
    case 'meeting':
      return {
        color: theme.palette.success.main,
        bgColor: theme.palette.success.light,
        icon: <PeopleIcon fontSize="small" />,
      };
    case 'email':
      return {
        color: theme.palette.info.main,
        bgColor: theme.palette.info.light,
        icon: <MailIcon fontSize="small" />,
      };
    case 'note':
    default:
      return {
        color: theme.palette.grey[600],
        bgColor: theme.palette.grey[200],
        icon: <NoteIcon fontSize="small" />,
      };
  }
};

export default function ActivityTimeline({ activities = [] }) {
  const theme = useTheme();

  if (!activities.length) {
    return (
      <Typography variant="body2" color="text.secondary">
        No activities yet.
      </Typography>
    );
  }

  return (
    <Box sx={{ position: 'relative' }}>
      {activities.map((act, index) => {
        const cfg = typeConfig(theme, act.type);
        const createdAt = new Date(act.activity_date);
        const isLast = index === activities.length - 1;

        return (
          <Box key={act.id || index} sx={{ position: 'relative', pb: isLast ? 0 : 3 }}>
            <Stack direction="row" spacing={2}>
              {/* Left side - Date */}
              <Box sx={{ minWidth: 120, pt: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  {createdAt.toLocaleDateString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Typography>
              </Box>

              {/* Middle - Icon with connector */}
              <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar
                  sx={{
                    bgcolor: cfg.bgColor,
                    color: cfg.color,
                    width: 40,
                    height: 40,
                    border: `2px solid ${cfg.color}`,
                    zIndex: 1,
                  }}
                >
                  {cfg.icon}
                </Avatar>
                {!isLast && (
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                      position: 'absolute',
                      top: 40,
                      bottom: -16,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      borderColor: theme.palette.divider,
                      borderWidth: 1,
                    }}
                  />
                )}
              </Box>

              {/* Right side - Content */}
              <Box sx={{ flex: 1, pt: 0.5 }}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  {act.subject}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                  {act.type?.toUpperCase()} · Created by System
                </Typography>
                {act.description && (
                  <Typography variant="body2" color="text.primary">
                    {act.description}
                  </Typography>
                )}
              </Box>
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}

