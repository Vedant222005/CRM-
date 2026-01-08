import { Avatar, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';

export default function ActivityTimeline({ activities = [] }) {
  return (
    <List dense>
      {activities.map((act) => (
        <ListItem key={act.id} alignItems="flex-start">
          <ListItemAvatar>
            <Avatar>
              <EventIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={`${act.type.toUpperCase()} · ${act.subject}`}
            secondary={
              <>
                <Typography component="span" variant="body2">
                  {new Date(act.activity_date).toLocaleString()}
                </Typography>
                {act.description ? ` — ${act.description}` : ''}
              </>
            }
          />
        </ListItem>
      ))}
      {activities.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ px: 2 }}>
          No activities yet.
        </Typography>
      )}
    </List>
  );
}

